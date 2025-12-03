part of 'news_bloc.dart';

abstract class NewsState extends Equatable {
  const NewsState();

  @override
  List<Object?> get props => [];
}

class NewsInitial extends NewsState {}

class NewsLoading extends NewsState {
  const NewsLoading();
}

class NewsLoaded extends NewsState {
  final List<Article> articles;

  const NewsLoaded({required this.articles});

  @override
  List<Object?> get props => [articles];
}

class NewsEmpty extends NewsState {
  final String message;

  const NewsEmpty({this.message = 'No news available'});

  @override
  List<Object?> get props => [message];
}

class NewsError extends NewsState {
  final String message;

  const NewsError(this.message);

  @override
  List<Object?> get props => [message];
}
