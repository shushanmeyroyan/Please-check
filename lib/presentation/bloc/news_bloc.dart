import 'package:equatable/equatable.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

import '../../domain/entities/article.dart';
import '../../domain/usecases/get_news.dart';

part 'news_event.dart';
part 'news_state.dart';

class NewsBloc extends Bloc<NewsEvent, NewsState> {
  final GetNews getNews;

  NewsBloc({required this.getNews}) : super(NewsInitial()) {
    on<FetchNewsEvent>(_onFetchNews);
  }

  Future<void> _onFetchNews(
    FetchNewsEvent event,
    Emitter<NewsState> emit,
  ) async {
    emit(const NewsLoading());

    final result = await getNews();

    result.fold(
      (failure) => emit(NewsError(failure.message)),
      (articles) {
        if (articles.isEmpty) {
          emit(const NewsEmpty());
        } else {
          emit(NewsLoaded(articles: articles));
        }
      },
    );
  }
}
